import { ref } from 'vue';
import api from '../api/api';

const requests = ref([]);

export function useRequests() {
    async function fetchRequests(status = '') {
        const res = await api.get('/requests', { params: { status } });
        requests.value = res.data;
    }

    async function createRequest(data) {
        const res = await api.post('/requests', data);
        requests.value.push(res.data);
    }

    async function assignMaster(id, masterId) {
        const res = await api.post(`/requests/${id}/assign`, { masterId });
        return res.data;
    }

    async function cancelRequest(id) {
        const res = await api.post(`/requests/${id}/cancel`);
        return res.data;
    }

    async function takeRequest(id) {
        const res = await api.post(`/requests/${id}/take`);
        return res.data;
    }

    async function completeRequest(id) {
        const res = await api.post(`/requests/${id}/complete`);
        return res.data;
    }

    return { requests, fetchRequests, createRequest, assignMaster, cancelRequest, takeRequest, completeRequest };
}
