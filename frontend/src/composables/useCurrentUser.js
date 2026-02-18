import { ref } from 'vue'

export const currentUser = ref({ id: null, name: 'None', role: null })

export function setCurrentUser(user) {
  currentUser.value = user
}