import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'timeago.js'
import axios from 'axios'
import './home.css'

function Home() {

    const [notes, setNotes] = useState([]);
    const [token, setToken] = useState('')
    const [search, setSearch] = useState('')

    const getNotes = async (token) => {
        console.log(token)
        const res = await axios.get('api/notes', {
            headers: { Authorization: token }
        })
        console.log(res)
        setNotes(res.data)
      
    }

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase()) ||
        note.category.toLowerCase().includes(search.toLowerCase())
    )

    useEffect(() => {
        const token = localStorage.getItem('tokenStore')
       
        setToken(token)
        if (token) {
            getNotes(token)
        }

    }, [])

const deleteNote = async(id)=>{
    try {
        if(token){
            await axios.delete(`/api/notes/${id}`,{
                headers:{Authorization:token}
            })
            getNotes(token)
        }
        
    } catch (err) {
        window.location.href = '/';
    }

}



    return (
        <div className="notes-wrapper">
            <div className="welcome-header">
                <h1>Welcome to Your Personal Notes Keeper!</h1>
                <p>Organize your thoughts and ideas efficiently. Create, edit, and manage your notes here.</p>
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search notes by title, content, or category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>
            {filteredNotes.length === 0 && notes.length > 0 ? (
                <div className="no-notes">
                    <h2>No notes match your search.</h2>
                    <p>Try a different keyword.</p>
                </div>
            ) : filteredNotes.length === 0 ? (
                <div className="no-notes">
                    <h2>No notes yet!</h2>
                    <p>Start by creating your first note.</p>
                    <Link to="/create" className="create-link">Create Note</Link>
                </div>
            ) : (
                filteredNotes.map(note => (
                    <div className="card" key={note._id}>
                        <h4 title={note.title}>{note.title}</h4>
                        <div className="text-wrapper">
                            <p>{note.content}</p>
                        </div>
                        <p className='category'>Category: {note.category}</p>
                        <p className='date'>{format(note.date)}</p>
                        <div className="card-footer">
                            {note.name}
                            <Link to={`edit/${note._id}`}> Edit</Link>
                        </div>
                        <button className='close' onClick={()=>deleteNote(note._id)} >X</button>
                    </div>
                ))
            )}
        </div>
    )
}

export default Home