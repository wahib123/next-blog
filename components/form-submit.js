'use client';
import React from 'react'
import { useFormStatus } from 'react-dom';

const formSubmit = ({children}) => {
    const {pending} = useFormStatus();
  return (
    <button type='submit' disabled={pending}>{pending ? "Loading..." : children }</button>
  )
}

export default formSubmit