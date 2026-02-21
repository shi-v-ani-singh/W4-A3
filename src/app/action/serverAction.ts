'use server'

import ContactForm from "../contact/page"
import { ContactFormData } from "../contactSchema"

const registerContact = async(data:ContactFormData)=>{
    const name = data.get('name');
    
}