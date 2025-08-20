from flask import render_template, request, flash, redirect, url_for, jsonify
from flask_mail import Message
from app import app, mail
from forms import ContactForm
import logging

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/services')
def services():
    return render_template('services.html')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    form = ContactForm()
    
    if form.validate_on_submit():
        try:
            # Create email message
            msg = Message(
                subject=f'New Contact Form Submission from {form.name.data}',
                recipients=['maliksubi@hotmail.com'],
                body=f"""
New contact form submission:

Name: {form.name.data}
Email: {form.email.data}
Phone: {form.phone.data}
Medicine Requirement: {form.medicine_requirement.data or 'Not specified'}

Message:
{form.message.data}

---
Sent from Malik Subhan Rauf's website contact form
                """
            )
            
            mail.send(msg)
            flash('Thank you! Your message has been sent successfully. We will get back to you soon.', 'success')
            logging.info(f"Contact form submitted successfully by {form.email.data}")
            return redirect(url_for('contact'))
            
        except Exception as e:
            logging.error(f"Error sending email: {str(e)}")
            flash('Sorry, there was an error sending your message. Please try again or contact us directly.', 'error')
    
    return render_template('contact.html', form=form)
