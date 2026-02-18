<template>
    <div class="form-container">
        <h2>Create Request</h2>
        <form @submit.prevent="submit">
            <input v-model="clientName" placeholder="Client Name" required />
            <input v-model="phone" placeholder="Phone" required />
            <input v-model="address" placeholder="Address" required />
            <textarea v-model="problemText" placeholder="Problem" required></textarea>
            <button type="submit">Create</button>
        </form>
    </div>
</template>

<script>
import { ref } from 'vue';
import { useRequests } from '../composables/useRequests';

export default {
    setup() {
        const { createRequest } = useRequests();

        const clientName = ref('');
        const phone = ref('');
        const address = ref('');
        const problemText = ref('');

        async function submit() {
            await createRequest({
                clientName: clientName.value,
                phone: phone.value,
                address: address.value,
                problemText: problemText.value
            });

            // Очистка полей
            clientName.value = '';
            phone.value = '';
            address.value = '';
            problemText.value = '';

            alert('Заявка создана!');
        }

        return { clientName, phone, address, problemText, submit };
    }
};
</script>

<style scoped>
.form-container {
    background: #fff;
    padding: 20px;
    margin-top: 20px;
    border-radius: 8px;
    max-width: 400px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

button {
    background-color: #4CAF50;
    color: white;
    border: none;
}

button:hover {
    background-color: #45a049;
}
</style>