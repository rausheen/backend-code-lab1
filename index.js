const express=require('express');
const fileUpload = require('express-fileupload');
const app = express();
const port = 3500;
const path=require('path');

app.use(fileUpload());

app.get('/',(req,res)=>{
    res.sendFile(__dirname+'/views/index.html');
});

app.post('/upload', function(req, res) {
    if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).send('No files were uploaded.');
    }
    console.log(req.files);

    const uploadedFile = req.files.uploadedFile;
    const uploadDir = path.join(__dirname, 'uploads');
    if (!require('fs').existsSync(uploadDir)) {
        require('fs').mkdirSync(uploadDir);
    }

    const uploadPath = path.join(uploadDir, uploadedFile.name);
    uploadedFile.mv(uploadPath, function(err) {
        if (err) {
            return res.status(500).send(err);
        }
        res.send('File uploaded successfully!');
    });
});

app.listen(port,()=>{
    console.log('server is running');
});


// yeh code desktop pe file upload karne ke liye hai
// isme express aur express-fileupload ka use kiya gaya hai
// command => nodemon index.js & node index.js
// teacher Name => Richa Maam