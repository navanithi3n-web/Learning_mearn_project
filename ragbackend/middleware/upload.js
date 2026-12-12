import multer from "multer";
//Storage
const storage= multer.memoryStorage();
//Accept only PDF files
const upload =multer({
    storage,

    limits:{
        fileSize: 500*1024*1024
    },
    fileFilter:(req,file,cb)=>
    {
        if(file.mimetype === "application/pdf")
        {
            cb(null,true);
        }
        else{
            cb(new Error("Only PDF files allowed"));
        }
    }
}
);
export default upload;