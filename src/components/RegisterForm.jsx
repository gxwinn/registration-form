import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import FormField from "./FormField";

function RegisterForm() {
  const [users, setUsers] = useState([]);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setUsers((prev) => [...prev, data]);
    toast.success("Пользователь добавлен!");
    reset();
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    boxSizing: "border-box",
    fontSize: "14px",
    outline: "none"
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600"
  };

  return (
    <div style={{ maxWidth: "400px" }}>
      <div style={{
        padding: "30px",
        backgroundColor: "white",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        border: "1px solid #eee",
        marginBottom: "30px"
      }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormField label="Имя" error={errors.name?.message}>
            <input
              style={inputStyle}
              placeholder="Введите ваше имя"
              {...register("name", { required: "Имя обязательно" })}
            />
          </FormField>

          <FormField label="Email" error={errors.email?.message}>
            <input
              style={inputStyle}
              placeholder="example@mail.com"
              {...register("email", {
                required: "Email обязателен",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Введите корректный email",
                },
              })}
            />
          </FormField>

          <FormField label="Пароль" error={errors.password?.message}>
            <input
              type="password"
              style={inputStyle}
              placeholder="Минимум 6 символов"
              {...register("password", {
                required: "Пароль обязателен",
                minLength: { value: 6, message: "Пароль слишком короткий" },
              })}
            />
          </FormField>

          <FormField label="Подтверждение" error={errors.confirmPassword?.message}>
            <input
              type="password"
              style={inputStyle}
              placeholder="Повторите пароль"
              {...register("confirmPassword", {
                required: "Нужно подтвердить пароль",
                validate: (value) =>
                  value === watch("password") || "Пароли не совпадают",
              })}
            />
          </FormField>

          <button type="submit" style={buttonStyle}>Зарегистрироваться</button>
        </form>
      </div>

      {users.length > 0 && (
        <div style={{ fontFamily: "sans-serif" }}>
          <h3 style={{ marginBottom: "15px" }}>Зарегистрированные пользователи:</h3>
          {users.map((user, index) => (
            <div key={index} style={{
              marginBottom: "10px",
              padding: "15px",
              backgroundColor: "#f8f9fa",
              fontSize: "14px"
            }}>
              <p style={{ margin: "0" }}><strong>{index + 1}. {user.name}</strong> ({user.email})</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RegisterForm;
