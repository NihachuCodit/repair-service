<template>
    <div>
        <h2>Master Panel</h2>

        <table border="1" cellpadding="5" cellspacing="0">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Client</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Problem</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="req in masterRequests" :key="req.id">
                    <td>{{ req.id }}</td>
                    <td>{{ req.clientName }}</td>
                    <td>{{ req.phone }}</td>
                    <td>{{ req.address }}</td>
                    <td>{{ req.problemText }}</td>
                    <td>{{ req.status }}</td>
                    <td>
                        <button v-if="req.status === 'assigned'" @click="takeRequest(req.id)">Take in Progress</button>
                        <button v-if="req.status === 'in_progress'" @click="finishRequest(req.id)">Finish</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import axios from 'axios'
import { currentUser } from '../composables/useCurrentUser.js'

const requests = ref([])

async function fetchRequests() {
    try {
        const res = await axios.get('http://localhost:3000/requests')
        requests.value = res.data
    } catch (err) {
        console.error(err)
    }
}

async function takeRequest(id) {
    try {
        await axios.post(`http://localhost:3000/requests/${id}/take`, { masterId: currentUser.value.id })
        await fetchRequests()
    } catch (err) {
        alert(err.response?.data?.message || 'Error taking request')
    }
}

async function finishRequest(id) {
    try {
        await axios.post(`http://localhost:3000/requests/${id}/finish`)
        await fetchRequests()
    } catch (err) {
        console.error(err)
    }
}

const masterRequests = computed(() => {
    if (!currentUser.value || currentUser.value.role !== 'master') return []
    return requests.value.filter(r => r.assignedToId === currentUser.value.id)
})

watch(currentUser, () => {
    fetchRequests()
})

onMounted(() => {
    fetchRequests()
})
</script>


<style scoped>
div {
    padding: 20px 20px 20px 0px;
}

table {
    background: #fff;
    border-radius: 6px;
    overflow: hidden;
}

button {
    min-width: 60px;
}

button.assign {
    background-color: #2196F3;
    color: white;
    border: none;
}

button.assign:hover {
    background-color: #1976D2;
}

button.cancel {
    background-color: #f44336;
    color: white;
    border: none;
}

button.cancel:hover {
    background-color: #d32f2f;
}

button.take {
    background-color: #FF9800;
    color: white;
    border: none;
}

button.take:hover {
    background-color: #FB8C00;
}

button.complete {
    background-color: #4CAF50;
    color: white;
    border: none;
}

button.complete:hover {
    background-color: #45a049;
}
</style>