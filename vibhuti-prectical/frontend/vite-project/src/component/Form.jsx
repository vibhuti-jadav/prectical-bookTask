import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios"

const Form = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [price, setPrice] = useState("");
  const [publicationYear, setPublicationYear] = useState("");
  const [createdAt, setCreatedAt] = useState("");

  const [data, setData] = useState(()=>{
    const saved = localStorage.getItem("books")

    return saved ? JSON.parse(saved) : []
  });

  useEffect(()=>{
    localStorage.setItem("books" , JSON.stringify(data))
  })


    useEffect(()=>{
        axios.get('localhost:5000/book')
        .then((res)=>(res.data.allbook))
        .catch((err)=>console.error("there not fetch boook data"))
    })

  const [edit , setEdit] = useState(null)

  function handleAdd(e) {
    e.preventDefault();

    let bookData = {
      title,
      author,
      genre,
      price,
      publicationYear,
      createdAt,
    };

    if(edit !== null){

        axios.patch(`localhost:5000/book/${data[edit]._id}`,bookData)
        .then((res)=>res.data.bookData)
        .catch((err)=>console.log("there not updated",err))

    }else{

        axios.post('localhost:5000/book/add',bookData)
        .then((res)=>{
            const bookData = [...data, obj]
            setData(bookData)
        })
        .catch((err)=>console.err("there was not add data",err))

    }
    clearFrom()
  }

  useEffect(()=>{
    axios.delete(`localhost:5000/book/${id}`)
    .then((res)=>res.data.bookData)
    .catch((err)=>console.error("there was not delete",err))
  })

  useEffect(()=>{
    axios.get("localhost:5000/book/allbook")
    .then((res)=>res.data.allbook)
    .catch((err)=>console.error("there was a unabale to fetch ",err))
  })


  function handleEdit(index){
    setEdit(index)
    setTitle(data[index].title)
    setAuthor(data[index].author)
    setGenre(data[index].genre)
    setPrice(data[index].price)
    setPublicationYear(data[index].price)
    setCreatedAt(data[index].createdAt)
  }


  function clearFrom() {
    setTitle("");
    setAuthor("");
    setGenre("");
    setPrice("");
    setPublicationYear("");
    setCreatedAt("");
  }

  return (
    <>
    
      <form action="">
        <input
          type="text"
          value={title}
          placeholder="type title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          value={author}
          placeholder="enter author name"
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          type="text"
          value={genre}
          placeholder="enter genre name"
          onChange={(e) => setGenre(e.target.value)}
        />
        <input
          type="number"
          value={price}
          placeholder="enter price"
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="number"
          value={publicationYear}
          placeholder="enter public year"
          onChange={(e) => setPublicationYear(e.target.value)}
        />
        <input
          type="date"
          value={createdAt}
          placeholder="enter created date"
          onChange={(e) => setCreatedAt(e.target.value)}
        />

        <button type="submit" onClick={handleAdd}>
          {" "}
          add{" "}
        </button>
      </form>

      <table>
        <tr>
          <th>title</th>
          <th>author</th>
          <th>genre</th>
          <th>price</th>
          <th>publicationYear</th>
          <th>createdAt</th>
          <th>Action</th>
        </tr>

        {data.map((book , index ,id) => (
          <tbody colspan="2" key={book.id}>
            <td>{book.title} </td>
            <td>{book.author}</td>
            <td>{book.genre}</td>
            <td>{book.price}</td>
            <td>{book.publicationYear}</td>
            <td>{book.createdAt}</td>

            
            <button onClick={()=>handleEdit(index)}>Edit</button>
            <button onClick={()=>hanleDel(id)}>Delete</button>
            
          </tbody>
        ))}
      </table>
    </>
  );
};

export default Form;
