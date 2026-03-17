import React from 'react'
import { useState } from 'react'
import './Contacts.css';

export default function Contacts() {
  const [form, setForm] = useState({ name: "", email: "", mensage: ""});
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);
    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm((prev) => ({...prev, [name]: value}))
    }
    // Valida y envia
    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!form.name.trim()) newErrors.name = "Nombre Rquerido";
        //dos ejercisios de validaciones de formularios en react
        if (!form.email.trim()) {
            newErrors.email = "Email Requerido";

        } else if (!/\S+@\S+\.\s+/.test(form.email)) {
            newErrors.email = "Email Invalido";
        }
        if (!form.mensage.trim()) newErrors.mensage = "Mensage Requerido";

        //Investigar y hacer dos ejercisios con Object
        if(Object.keys(newErrors).length === 0){
            // Simular envio
            setSent(true);
            setForm({name: "", email: "", message: ""});
            setErrors({});
            // Ocula mensage despues de 4 segundos

            setTimeout(() => setSent(false), 4000);
        } else {
            setErrors(newErrors)
        }
    };

  return (
        <section id="contacto" className="contact-section">
            <h2>Seccion De Contactos</h2>

            {sent && (
                <div className="success-msg">
                    !Gracias, nos pondremos en contacto pronto!
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <div className="field">
                    <label>Nombre:</label>
                    <input type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    />
                    {errors.name && <span className="error">{errors.name}</span>}
                    <label>Email:</label>
                    <input type="email" name='email' value={form.email}
                    onChange={handleChange}/>
                    {errors.email && <span className='error'>{errors.email}</span>}
                    <label>Mensaje:</label>
                    <textarea name="message" rows="5" value={form.message}
                    onChange={handleChange}/>
                    {errors.mensaje && <span className='error'>{errors.mensaje}</span>}
                </div>
                <button type='submit' className='btn-primary'>Enviar</button>
            </form>
        </section>
    )
}
