<template>
    <div>
        <h2>Dispatcher Panel</h2>

        <p v-if="!isDispatcher">Available only for the dispatcher</p>

        <div v-else>
            <label for="status-filter">Filter by status:</label>
            <select id="status-filter" v-model="statusFilter">
                <option value="all">All</option>
                <option value="new">New</option>
                <option value="assigned">Assigned</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
                <option value="canceled">Canceled</option>
            </select>

            <table border="1" cellpadding="5" cellspacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Client</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Problem</th>
                        <th>Status</th>
                        <th>Assigned To</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="req in filteredRequests" :key="req.id">
                        <td>{{ req.id }}</td>
                        <td>{{ req.clientName }}</td>
                        <td>{{ req.phone }}</td>
                        <td>{{ req.address }}</td>
                        <td>{{ req.problemText }}</td>
                        <td>{{ req.status }}</td>
                        <td>{{ req.assignedToName || '-' }}</td>
                        <td>
                            <button v-if="req.status === 'new'" @click="assignMaster(req.id, 5)">Assign Master
                                1</button>
                            <button v-if="req.status === 'new'" @click="assignMaster(req.id, 6)">Assign Master
                                2</button>
                            <button v-if="req.status === 'new'" @click="cancelRequest(req.id)">Cancel</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import axios from 'axios'
import { currentUser } from '../composables/useCurrentUser.js'

const requests = ref([])
const statusFilter = ref('all')

const isDispatcher = computed(() => currentUser.value?.role === 'dispatcher')

async function fetchRequests() {
    try {
        const res = await axios.get('http://localhost:3000/requests')
        requests.value = res.data
    } catch (err) {
        console.error(err)
    }
}

async function assignMaster(id, masterId) {
    try {
        await axios.post(`http://localhost:3000/requests/${id}/assign`, { masterId })
        await fetchRequests()
    } catch (err) {
        console.error(err)
    }
}

async function cancelRequest(id) {
    try {
        await axios.post(`http://localhost:3000/requests/${id}/cancel`)
        await fetchRequests()
    } catch (err) {
        console.error(err)
    }
}

const filteredRequests = computed(() => {
    if (!isDispatcher.value) return []
    let filtered = requests.value
    if (statusFilter.value !== 'all') {
        filtered = filtered.filter(r => r.status === statusFilter.value)
    }
    return filtered
})

// Обновляем список при смене Current User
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