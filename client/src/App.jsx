import {useForm} from "react-hook-form";


export default function App() {

    const {
        register,
        reset,
        formState: { errors },
        handleSubmit,
    } = useForm({
        mode: "onSubmit",
    });

    const sendDataToServer = async (data) => {
        try {
            const response = await fetch("api/data", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Network response was not ok");
            }

            const responseData = await response.json();
            console.log("Відповідь від сервера:", responseData);
        } catch (error) {
            console.error("Помилка при відправці даних:", error.message);
        }
    };

    const onSubmit = (data) => {
        sendDataToServer(data);

        reset({
            firstName: "bill",
            lastName: "luo",
        });
    };

    return (
        <div className="App">
            <h1>React Hook Form for IPZ</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label>
                    Login:
                    <input
                        {...register("login", {
                            required: "Поле обов'язкове для заповнення!",
                            pattern: {
                                value: /^[A-Za-z0-9_]+$/,
                                message: "Логін має містити лише латинські символи!",
                            },
                        })}
                    />
                </label>
                <div style={{ height: 40 }}>
                    {errors?.login && <p>{errors?.login?.message || "Error!"}</p>}
                </div>

                <label>
                    FirstName:
                    <input
                        {...register("firstName", {
                            required: "Поле обов'язкове для заповнення!",
                            minLength: {
                                value: 5,
                                message: "Мінімум 5 символів",
                            },
                        })}
                    />
                </label>
                <div style={{ height: 40 }}>
                    {errors?.firstName && <p>{errors?.firstName?.message || "Error!"}</p>}
                </div>

                <label>
                    LastName:
                    <input
                        {...register("lastName", {
                            required: "Поле обов'язкове для заповнення!",
                            minLength: {
                                value: 5,
                                message: "Мінімум 5 символів",
                            },
                            maxLength: {
                                value: 25,
                                message: "Максимум 25 символів",
                            },
                        })}
                    />
                </label>
                <div style={{ height: 40 }}>
                    {errors?.lastName && <p>{errors?.lastName?.message || "Error!"}</p>}
                </div>

                <input type="submit" value="Відправити" />
            </form>
        </div>
    );
}
