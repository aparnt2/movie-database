import React, { useState } from 'react';
import './BollywoodMovies.css'


function BollywoodMovies({bollywodmovies}) {
        
    const[loading,setloading]=useState(false)
    const[genre,setgenre]=useState("All")
    const[movies,setmovies]=useState(bollywodmovies)
    const[search,setsearch]=useState("")
    const[sortby,setsortby]=useState('title')

    const getrating=(rating)=>{
        if(rating>9)return "blockbuster"
        if(rating >8) return "superhit"
        if(rating >7)return "hit"
        return "Average"

    }

    

  return (
    <div className='bolloywood-movies'>
        <h1>Bollywood Hits</h1>
        { loading ?
        <div className='loading-spinner'>
            <p>Loading Movies..............</p>

        </div>
        :   <div className='movie-content'>
            <div className='main grid'>
                {
                    movies.map((movie)=>{
                        return(
                        <div className={`movie-card ${getrating}`} key={movie.id}>
                            <img src={movie.img} alt={movie.titile}  className='movie-image'/>
                            <h3 className='movie-title'>{movie.titile}</h3>
                            <p>{movie.year}</p>
                            <p className={`rating ${getrating} `}>{movie.rating}/10</p>
                            
                            <p>{movie.genre}</p>

                        </div>)
                    })
                }

            </div>

            </div>
        
        }
      
    </div>
  )
}

export default BollywoodMovies
