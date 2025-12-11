const aboutUsSchema = new mongoose.Schema({
    title: String,
    content: String,
    imageId: String
});

const AboutUs = mongoose.model('AboutUs', aboutUsSchema);