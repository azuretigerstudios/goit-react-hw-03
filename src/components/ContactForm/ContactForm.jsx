import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { nanoid } from 'nanoid';

// Validation schema with Yup
const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Too short!')
    .max(30, 'Too long!')
    .required('Required'),
  number: Yup.string()
    .matches(/^[0-9]+$/, 'Must be digits only')
    .min(6, 'Too short!')
    .max(15, 'Too long!')
    .required('Required'),
});

const ContactForm = ({ addContact, contacts }) => {
  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      validationSchema={ContactSchema}
      onSubmit={(values, { resetForm, setSubmitting }) => {
        const isDuplicate = contacts.some(
          (c) => c.name.toLowerCase() === values.name.toLowerCase()
        );

        if (isDuplicate) {
          alert(`${values.name} is already in contacts!`);
          setSubmitting(false);
          return;
        }

        const newContact = { id: nanoid(), ...values };
        addContact(newContact);
        resetForm();
      }}
    >
      {({ isSubmitting }) => (
        <Form style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <label htmlFor="name">Name</label>
            <Field
              type="text"
              name="name"
              id="name"
              placeholder="Enter name"
            />
            <ErrorMessage
              name="name"
              component="div"
              style={{ color: 'red', fontSize: '12px' }}
            />
          </div>

          <div>
            <label htmlFor="number">Number</label>
            <Field
              type="text"
              name="number"
              id="number"
              placeholder="Enter number"
            />
            <ErrorMessage
              name="number"
              component="div"
              style={{ color: 'red', fontSize: '12px' }}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              padding: '8px 12px',
              border: 'none',
              borderRadius: '5px',
              backgroundColor: 'teal',
              color: 'white',
              cursor: 'pointer',
            }}
          >
            Add Contact
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default ContactForm;
