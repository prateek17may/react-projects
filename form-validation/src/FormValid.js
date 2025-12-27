import './FormValid.css';
import {useState} from 'react';

const FormValid = () => {

    const[name,setName] = useState('')
    const[email,setEmail] = useState('')
    const[password,setPassword] = useState('')
    const[confirmPassword,setConfirmPassword] = useState('')
    const[age,setAge] = useState('')
    const[gender,setGender] = useState('')
    const[errors,setErrors] = useState('')

    const validateForm = () =>{
        const errors = {};

        if(!name){
            errors.name = <p style={{color:'red'}}>Name is required!</p>;
        }
        if(!email){
            errors.email = <p style={{color:'red'}}>Email is required!</p>;
        }else if(!/\S+@\S+\.\S+/.test(email)){
           errors.email = <p style={{color:'red'}}>Email is invalid</p>;
        }
        if(!password){
            errors.password = <p style={{color:'red'}}>Password is required!</p>;
        }else if(password.length < 8){
            errors.password = <p style={{color:'red'}}>Password must be atleast 8 characters</p>;
        }
        if(!confirmPassword){
            errors.confirmPassword = <p style={{color:'red'}}>Confirm Password is required!</p>;
        }else if(confirmPassword !== password){
            errors.confirmPassword = <p style={{color:'red'}}>Password do not match!</p>;
        }
        if(!age){
            errors.age = <p style={{color:'red'}}>Age is required!</p>;
        }else if(isNaN(age)|| age<18){
             errors.age =<p style={{color:'red'}}>Age must be a number and atleast 18</p>;
        }
        if(!gender){
            errors.gender =<p style={{color:'red'}}>Gender is required!</p>;
        }

        console.log(errors);
        return errors;
    }
    function handleSubmit(e){
        e.preventDefault()

        const validationErrors = validateForm()
        if(Object.keys(validationErrors).length>0){
            setErrors(validationErrors)
        }else{
           console.log("Form Submitted");
        }
       
    }
  return (
    <div className='container'>
        <h1>Form Validation</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label>
                <input type='text' value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter your name'/>
                {errors.name}
            </div>
            <div>
                <label>Email:</label>
                <input type='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Enter your email '/>
                {errors.email}
            </div>
            <div>
                <label>Password:</label>
                <input type='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='Enter your password '/>
                {errors.password}
            </div>
            <div>
                <label>Confirm Password:</label>
                <input type='password' value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}placeholder=' Confirm your password'/>
                {errors.confirmPassword}
            </div>
            <div>
                <label>Age:</label>
                <input type='text' value={age} onChange={(e)=>setAge(e.target.value)} placeholder='Enter your age '/>
                {errors.age}
            </div>
            <div>
                <label>Gender:</label>
                <select value={gender} onChange={(e)=>setGender(e.target.value)}>
                   <option value=''>Select Gender</option>
                   <option value='male'>Male</option>
                   <option value='female'>Female</option>
                </select>
                {errors.gender}
            </div>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default FormValid