const { json } = require("express");
const Movie = require("../model/movie.model");

exports.getMovie = async (req, res) => {

    try {
        const movie = await Movie.find();
        res.status(201).json(movie)


    } catch (error) {
        res.status(500).json({ massage: error })

    }
}


exports.getMoviedetails = async(req, res) => {

    try {
        const { id } = req.params;
        const image = await Movie.findById(id)
        res.status(201).json(movie)



    } catch (error) {
        res.status(500).json({ massage: error })

    }
}

exports.createMovie = async(req, res) => {

    try {
        const{names,movie,title,year}= req.body;
        console.log(req.body)
        const ab = new Movie({
            names,
            movie,
            year,
            title,
            image:req.file ? req.file.path : null

        });
        console.log(ab)
         const movi = await ab.save();
      
      console.log(movi);
      res.status(201).json(movi);
        //const mov = await Movie.create(req.body);
       // res.status(201).json(mov)
  

    } catch (error) {
        res.status(500).json({ massage: error })
        console.log(error)


    }
}


exports.updateMovie = async(req, res) => {
    try {
        const {id} = req.params;
        const movie = await Image.findByIdAndUpdate(id,req.body)
        res.status(201).json(movie)
        console.log(movie)

    }catch(error){
        res.status(500).json({ massage:error})
console.log(error)

    }
}


exports.deleteMovie = async(req, res) => {
    try {
        const { id } = req.body;
        console.log(id)
        const ke = await Movie.findByIdAndDelet(id);
        console.log(ke)
        req.status(201).json({ massage: "deleete suceafull" })



    } catch (error) {

        res.status(201).json({ massage: error })

    }
}

exports.insertMovie = async(req,res)=>{
    try{
       console.log(req.body)
     console.log(req.file)
       const {name,title,movie,year} = req.body;
       const insert = new  Movie({name,movie,title,year,
        movie:req.file ? req.file.path : null 
        

       })
      
     const saveinsertMovie = await insert.save();
     res.status(201).json(saveinsertMovie);

    }catch(error){
        res.status(501).json(error)

    }
}