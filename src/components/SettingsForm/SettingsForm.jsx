import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '../Button/Button';
import styles from './SettingsForm.module.scss';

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
        localStorage.setItem('mazeGameSettings', JSON.stringify(data));
        onStart(data);
    };

    return (
        <form className={styles['settings-form']} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles['form-group']}>
                <label>Ім'я гравця:</label>
                <input {...register("username")} placeholder="Hero" type="text" />
                <span className={styles.error}>{errors.username?.message}</span>
            </div>

            <div className={styles['form-group']}>
                <label>Складність:</label>
                <select {...register("difficulty")}>
                    <option value="easy">Легко (9x9)</option>
                    <option value="medium">Середньо (15x15)</option>
                    <option value="hard">Важко (21x21)</option>
                </select>
                <span className={styles.error}>{errors.difficulty?.message}</span>
            </div>

            <div className={`${styles['form-group']} ${styles['checkbox-group']}`}>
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