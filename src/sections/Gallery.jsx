import React, {useState} from "react";
import {Gallery} from "../data/Gallery";
import  "./Gallery.css";
import "./Contacts.css"

export default function gallery(){
    const{selected, setSelected} = useState(null);

  return (
    <div>
      <section id="gallery" className="gallery-section">
        <h2>Galería</h2>
        <div className="mosaico">
            {Gallery.map((item)=>(
                <img
                key={item.id}
                src={item.url}
                alt={`Foto ${item.id}`}
                className="thumb"
                onClick={() => setSelected(item.url)}
                />
            ))}
        </div>
        { selected &&(
        <div className="lightbox" onClick={()=> setSelected(null)}>
            <img src={selected} alt="Ampiada" className="lightbox-img" />
            <span className="close">&times</span>
        </div>
    )}
      </section>
    </div>
  )
}
