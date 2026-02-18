import { ref } from 'vue';

const user = ref(null);

export function useAuth() {
    function login(selectedUser) {
        user.value = selectedUser;
    }

    function logout() {
        user.value = null;
    }

    return { user, login, logout };
}