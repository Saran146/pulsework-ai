import {z} from "zod";

const clean=(text)=>text.replace(/[<>]/g,"");

const studentSchema=z.object({
    name:z.string().min(4,"Atleat 4 charachters").max(20,"Maximum 20 characters").trim().regex(/^[A-Za-z .]+$/,"valid").transform(clean),
    email:z.string().email("Enter a valid email").trim().transform(clean),
    age:z.coerce.number().min(18,"Age should be 18 or above").max(60,"Age should be 60 or below"),

    course:z.enum(["CSE","IT","ECE","MECH"],{
        message:"select a course"
        }),
});
export default studentSchema