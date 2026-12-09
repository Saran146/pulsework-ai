import{ useForm } from "react-hook-form"
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import studentSchema from "@/lib/studentSchema"

const StudentForm = ({onAdd}) => {
      const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({resolver:zodResolver(studentSchema)
    
  })

  const submit=(data)=>{
    onAdd(data);
    reset();
  }
    return(
        <div className="shadow p-4 bg-yellow-100 rounded-lg mt-2 mb-2 mx-2 my-2 ">
            <form onSubmit={handleSubmit(submit)}>
                <input className="border border-gray-300 p-2 bg-green-100" {...register("name")} placeholder="enter the value"></input>
                <p>{errors.name?.message}</p>
                <input className="border border-gray-300 p-2 bg-red-100" {...register("email")} placeholder="enter the value"></input>
                <p>{errors.email?.message}</p>
                <input className="border border-gray-300 p-2 bg-blue-100"           {...register("age")} placeholder="enter the value"></input>
                 <p>{errors.age?.message}</p>
                <select className="border border-gray-300 p-2 bg-brown-100" {...register("course")}>
                    <option >IT</option>
                    <option >CSE</option>
                    <option >ECE</option>
                    <option>MECH</option>
                </select>
                <p>{errors.course?.message}</p>
                <button type="submit">add student</button>

            </form>
        </div>
    )
  
}

export default StudentForm