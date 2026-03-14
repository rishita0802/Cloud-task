const express=require('express');
const multer=require('multer');
const path=require('path');

const app=express();
const upload=multer({ dest: 'uploads/' });
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/upload', upload.single('file'), (req, res) => {
    const file=req.file;
    if(!file){
        return res.status(400).json({ message: 'No file uploaded' });
    }
    res.json({ message: 'File uploaded successfully' });
});

app.listen(3000, (err) => {
    if(err){
        console.error('Error starting server:', err);
        return;
    }
    console.log('Server is running on port 3000');
});