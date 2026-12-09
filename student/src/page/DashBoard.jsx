
import React, { useEffect } from 'react';
import socket from "../services/socket";

function DashBoard() {

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });

    socket.on("connect_error", (error) => {
      console.error("Connection error:", error.message);
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-800">
            Student Dashboard
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Welcome to Student Management System
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-800">
              Welcome Back!
            </h2>

            <p className="text-gray-500 text-sm mt-3 leading-6">
              Manage student information and keep track of
              academic activities easily from your dashboard.
            </p>
          </div>

          <img
            src="https://illustrations.popsy.co/blue/education.svg"
            alt="Education"
            className="w-40 h-36 object-contain"
          />

        </div>

      </div>

    </div>
  );
}

export default DashBoard;
