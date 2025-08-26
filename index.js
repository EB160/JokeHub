import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

const API_URL = "https://v2.jokeapi.dev/joke";

app.use(express.static("public"));


async function fetchJoke(category, res){
  try{
    const response = await axios.get(`${API_URL}/${category}`);
    let jokeContent;
    if(response.data.type == "single"){
      jokeContent = response.data.joke;
    } else if (response.data.type == "twopart"){
      jokeContent = `${response.data.setup} <br> <br> ${response.data.delivery}`;
    }
    res.render("index.ejs", {
      content: jokeContent
    });
  } catch(error){
    console.log(`Error: ${error.message}`);
  }
}

app.get("/", (req,res)=>{
  res.render("index.ejs", {
    content: "Click a category to get a joke!"
  });
});

app.get("/get-programming", async (req,res)=>{
  fetchJoke("Programming", res);
});

app.get("/get-misc", async (req,res)=>{
  fetchJoke("Miscellaneous", res);
});

app.get("/get-dark", async (req,res)=>{
  fetchJoke("Dark", res);
});

app.get("/get-pun", async (req,res)=>{
  fetchJoke("Pun", res);
});

app.get("/get-spooky", async (req,res)=>{
  fetchJoke("Spooky", res);
});

app.get("/get-christmas", async (req,res)=>{
  fetchJoke("Christmas", res);
});

app.listen(port, ()=>{
  console.log("Listening");
});