import React, {useEffect, useState} from "react";
import {getUser, addUser, editUser, getAllUserTickets, generateTicketPdf, refundTicket} from "../model/userApi";
import {useNavigate} from "react-router-dom";
import {useTranslation} from "react-i18next";

export function useAppUserViewModel() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        telephone: "",
        password: "",
        confirmPassword: ""
    });
    const [showEditForm, setShowEditForm] = useState(false);
    const [originalUser, setOriginalUser] = useState(null);
    const [allTickets, setAllTickets] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { t } = useTranslation();
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    function updateField(field, value) {
        setForm(prev => ({
            ...prev,
            [field]: value
        }));
    }

    async function submitEdit() {
        setLoading(true);
        setError(null);

        try {
            const formData = { ...form };

            if (!formData.password) {
                delete formData.password;
                delete formData.confirmPassword;
            }

            await editUser(form);
            setShowEditForm(false);
        } catch (e) {
            setError("Błąd podczas wysyłania formularza");
        } finally {
            setLoading(false);
        }
    }

    async function startEditing() {
        setLoading(true);
        setError(null);

        try {
            const user = await getUser();

            setOriginalUser(user);

            setForm({
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                telephone: user.telephone ?? "",
                password: "",
                confirmPassword: ""
            });

            setShowEditForm(true);
        } catch (e) {
            setError("Nie udało się pobrać użytkownika");
        } finally {
            setLoading(false);
        }
    }

    function cancelEditing() {
        if (originalUser) {
            setForm({
                firstName: originalUser.firstName,
                lastName: originalUser.lastName,
                email: originalUser.email,
                telephone: originalUser.telephone ?? "",
                password: "",
                confirmPassword: ""
            });
        }

        setShowEditForm(false);
    }

    const fetchTickets = async () => {
        try {
            setLoading(true);
            const tickets = await getAllUserTickets();
            setAllTickets(tickets);
        } catch (err) {
            console.error("Error while fetching tickets: " + err);
        } finally {
            setLoading(false)
        }
    }

    const handleTicketPdf = async (ticketId) => {
        try {
            const blob = await generateTicketPdf(ticketId);

            const url = window.URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = `ticket-${ticketId}.pdf`;

            document.body.appendChild(a);
            a.click();

            a.remove();
            window.URL.revokeObjectURL(url);

        } catch (err) {
            console.error("Error while generating pdf: " + err);
        }
    };

    const handleTicketRefund = async (id) => {
        try {
            setLoading(true);
            await refundTicket(id);
            setAllTickets(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            console.error("Error while fetching tickets: " + err);
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchTickets();
    }, []);

    const validators = {
        firstName: (value) => {
            const regex = /^[A-Z][a-zA-Z-]{0,19}$/;
            return regex.test(value)
                ? ""
                : t("validation.firstName");
        },

        lastName: (value) => {
            const regex = /^[A-Z][a-zA-Z-]{0,39}$/;
            return regex.test(value)
                ? ""
                : t("validation.lastName");
        },

        email: (value) => {
            if (!value) return t("validation.email");
            const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            return ok ? "" : t("validation.emailFormat");
        },

        telephone: (value) => {
            return /^\d{9}$/.test(value)
                ? ""
                : t("validation.phone");
        },

        password: (value) => {
            const regex =
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,30}$/;

            return regex.test(value)
                ? ""
                : t("validation.password");
        },

        confirmPassword: (value, form) => {
            return value === form.password
                ? ""
                : t("validation.confirmPassword");
        }
    };

    const validateField = (name, value, form) => {
        const validator = validators[name];
        if (!validator) return "";

        if (name === "confirmPassword") {
            return validator(value, form);
        }

        return validator(value);
    };

    const handleChange = (field, value) => {
        const updatedForm = {
            ...form,
            [field]: value
        };

        setForm(updatedForm);

        setErrors((prev) => {
            const newErrors = { ...prev };

            newErrors[field] = validateField(field, value, updatedForm);

            if (field === "password") {
                newErrors.confirmPassword = validateField(
                    "confirmPassword",
                    updatedForm.confirmPassword,
                    updatedForm
                );
            }

            return newErrors;
        });
    };

    const handleSubmit = async (recaptchaToken) => {
        const hasErrors = Object.values(errors).some((e) => e);

        if (hasErrors || !recaptchaToken) {
            setErrors((prev) => ({
                ...prev,
                recaptcha: !recaptchaToken ? t("validation.recaptcha") : ""
            }));
            return;
        }

        setLoading(true);
        setError(null);

        try {
            await addUser(form, recaptchaToken);
            navigate('/login');
        } catch (e) {
            setError("Błąd podczas wysyłania formularza");
        } finally {
            setLoading(false);
        }
    };

    return {
        form,
        loading,
        showEditForm,
        allTickets,
        error,
        errors,
        submitEdit,
        startEditing,
        cancelEditing,
        handleTicketPdf,
        handleTicketRefund,
        handleSubmit,
        handleChange,
        updateField
    };
}