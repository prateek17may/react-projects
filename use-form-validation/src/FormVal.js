import { useForm } from "react-hook-form";
import './FormVal.css';

const FormVal = () => {

    const { handleSubmit, register, watch, formState: { errors } } = useForm();

    const password = watch("password");

    const onSubmit = (data) => console.log(data);

    return (
        <div className="container">
            <h1>Form Validation</h1>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div>
                    <label>Name:</label>
                    <input
                        {...register("name", { required: "Name is required!" })}
                    />
                    {errors.name && <span>{errors.name.message}</span>}
                </div>

                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        {...register("email", {
                            required: "Email is required!",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "Email is invalid!"
                            }
                        })}
                    />
                    {errors.email && <span>{errors.email.message}</span>}
                </div>

                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        {...register("password", {
                            required: "Password is required!",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters!"
                            }
                        })}
                    />
                    {errors.password && <span>{errors.password.message}</span>}
                </div>

                <div>
                    <label>Confirm Password:</label>
                    <input
                        type="password"
                        {...register("confirmPassword", {
                            required: "Confirm Password is required!",
                            validate: (value) =>
                                value === password || "Password does not match!"
                        })}
                    />
                    {errors.confirmPassword && (
                        <span>{errors.confirmPassword.message}</span>
                    )}
                </div>

                <div>
                    <label>Age:</label>
                    <input
                        {...register("age", { required: "Age is required!" })}
                    />
                    {errors.age && <span>{errors.age.message}</span>}
                </div>

                <div>
                    <label>Gender:</label>
                    <select
                        {...register("gender", { required: "Gender is required!" })}
                    >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                    {errors.gender && <span>{errors.gender.message}</span>}
                </div>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

export default FormVal;
