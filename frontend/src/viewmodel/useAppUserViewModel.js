import {useEffect, useState} from "react";
import {getUser, addUser, editUser, getAllUserTickets, generateTicketPdf, refundTicket} from "../model/userApi";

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

    function updateField(field, value) {
        setForm(prev => ({
            ...prev,
            [field]: value
        }));
    }

    async function submit(recaptchaToken) {
        setLoading(true);
        setError(null);

        try {
            await addUser(form, recaptchaToken);
        } catch (e) {
            setError("Błąd podczas wysyłania formularza");
        } finally {
            setLoading(false);
        }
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

    return {
        form,
        loading,
        showEditForm,
        allTickets,
        error,
        updateField,
        submit,
        submitEdit,
        startEditing,
        cancelEditing,
        handleTicketPdf,
        handleTicketRefund
    };
}