import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '../Button/Button';
import './SettingsForm.scss';

const schema = yup.object({
    username: yup.string().required("Введіть ім'я гравця").min(2, "Мінімум 2 літери"),
    difficulty: yup.string().required("Оберіть складність"),
    sound: yup.boolean(),
}).required();

const SettingsForm = ({ onStart, initialValues }) => {
    const { register, handleSubmit, formState: { errors }, setValue } = useForm({
        resolver: yupResolver(schema),
        defaultValues: initialValues || {
            username: '',
            difficulty: 'medium',
            sound: true
        }
    });

    useEffect(() => {
        const saved = localStorage.getItem('mazeGameSettings');
        if (saved) {
            const parsed = JSON.parse(saved);
            setValue('username', parsed.username);
            setValue('difficulty', parsed.difficulty);
            setValue('sound', parsed.sound);
        }
    }, [setValue]);

    const onSubmit = (data) => {
        // Зберігаємо в localStorage
        localStorage.setItem('mazeGameSettings', JSON.stringify(data));
        onStart(data);
    };

    return (
        <form className="settings-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
                <label>Ім'я гравця:</label>
                <input {...register("username")} placeholder="Hero" />
                <span className="error">{errors.username?.message}</span>
            </div>

            <div className="form-group">
                <label>Складність:</label>
                <select {...register("difficulty")}>
                    <option value="easy">Легко (5x5)</option>
                    <option value="medium">Середньо (10x10)</option>
                    <option value="hard">Важко (15x15)</option>
                </select>
                <span className="error">{errors.difficulty?.message}</span>
            </div>

            <div className="form-group checkbox-group">
                <label>
                    <input type="checkbox" {...register("sound")} />
                    Увімкнути звуки
                </label>
            </div>

            <Button type="submit">Почати гру</Button>
        </form>
    );
};

export default SettingsForm;