const errorHandler = (err,req,res,next) => {
  console.log(err.message);
  const statusCode=err.message || 500;
  res.status(500).json({
    "message":err.message||"Internal Server Error",
    "success":false
  })
}

export default errorHandler