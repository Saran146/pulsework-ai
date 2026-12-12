
import mongoose from "mongoose";
import { PDFParse } from "pdf-parse";

import Document from "../models/Document.js";
import Chunk from "../models/Chunk.js";

import {
    createEmbedding,
    generateAnswer
} from "../services/geminiService.js";

// Split PDF text into chunks
const splitText = (text) => {
    const words = text.split(/\s+/);
    const chunks = [];

    for (let i = 0; i < words.length; i += 150) {
        chunks.push(words.slice(i, i + 150).join(" "));
    }

    return chunks;
};

// Upload PDF document
export const uploadDocument = async (req, res) => {
    let document;

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF"
            });
        }

        if (!req.userId) {
            return res.status(401).json({
                message: "User not authenticated"
            });
        }

        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)
        });

        let result;

        try {
            result = await parser.getText();
        } finally {
            await parser.destroy();
        }

        const pdfText = result.text;

        if (!pdfText?.trim()) {
            return res.status(400).json({
                message: "No readable text found in PDF"
            });
        }

        const textChunks = splitText(pdfText);

        document = await Document.create({
            userId: String(req.userId),
            fileName: req.file.originalname
        });

        const chunkDocuments = [];

        for (const text of textChunks) {
            const embedding = await createEmbedding(
                text,
                "RETRIEVAL_DOCUMENT"
            );

            chunkDocuments.push({
                documentId: document._id,
                userId: String(req.userId),
                text,
                embedding
            });
        }

        await Chunk.insertMany(chunkDocuments);

        return res.status(201).json({
            message: "PDF uploaded successfully",
            documentId: document._id,
            fileName: document.fileName,
            totalChunks: chunkDocuments.length
        });

    } catch (error) {
        console.log("Upload Error:", error);

        if (document) {
            await Chunk.deleteMany({
                documentId: document._id
            });

            await Document.findByIdAndDelete(document._id);
        }

        return res.status(500).json({
            message: "PDF upload failed",
            error: error.message
        });
    }
};

// Ask question from uploaded PDF
export const askQuestion = async (req, res) => {
    try {
        const { question, documentId } = req.body;

        if (!req.userId) {
            return res.status(401).json({
                message: "User not authenticated"
            });
        }

        if (!question?.trim() || !documentId) {
            return res.status(400).json({
                message: "Question and document ID required"
            });
        }

        if (!mongoose.isValidObjectId(documentId)) {
            return res.status(400).json({
                message: "Invalid document ID"
            });
        }

        const document = await Document.findOne({
            _id: documentId,
            userId: String(req.userId)
        });

        if (!document) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }

        const embedding = await createEmbedding(
            question,
            "RETRIEVAL_QUERY"
        );

        const chunks = await Chunk.aggregate([
            {
                $vectorSearch: {
                    index: "vector_index",
                    path: "embedding",
                    queryVector: embedding,
                    numCandidates: 50,
                    limit: 3,
                    filter: {
                        $and: [
                            {
                                userId: {
                                    $eq: String(req.userId)
                                }
                            },
                            {
                                documentId: {
                                    $eq: document._id
                                }
                            }
                        ]
                    }
                }
            }
        ]);

        if (chunks.length === 0) {
            return res.json({
                question,
                answer: "Answer not found in uploaded document."
            });
        }

        const context = chunks
            .map(chunk => chunk.text)
            .join("\n");

        const answer = await generateAnswer(
            question,
            context
        );

        return res.json({
            question,
            answer
        });

    } catch (error) {
        console.log("Question Error:", error);

        return res.status(500).json({
            message: "Question answering failed",
            error: error.message
        });
    }
};
