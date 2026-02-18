<template>
  <div style="margin-left: 20px;">
    <h1>Repair Service App</h1>

    <div>
      <label for="user-select">Current User:</label>
      <select id="user-select" v-model="selectedUserId" @change="changeUser">
        <option :value="null">None</option>
        <option v-for="user in users" :key="user.id" :value="user.id">
          {{ user.name }} ({{ user.role }})
        </option>
      </select>
    </div>

    <hr />

    <router-view />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { currentUser, setCurrentUser } from './composables/useCurrentUser.js'
import axios from 'axios'

const users = ref([])
const selectedUserId = ref(null)

async function fetchUsers() {
  try {
    const res = await axios.get('http://localhost:3000/users')
    users.value = res.data
  } catch (err) {
    console.error('Error fetching users:', err)
  }
}

function changeUser() {
  const user = users.value.find(u => u.id === selectedUserId.value)
  setCurrentUser(user || { id: null, name: 'None', role: null })
}

onMounted(() => {
  fetchUsers()
})
</script>


<style scoped>
.app-container {
  margin-left: 20px;
}
</style>
