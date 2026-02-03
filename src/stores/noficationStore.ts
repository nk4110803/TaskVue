import {defineStore} from 'pinia';
import { ref } from 'vue';

export type typeMsg = 'success' | 'error' | 'info'| 'etc'

export const useNoficationStore = defineStore('notification', () => {
    const show=ref<boolean>(false)
    const message=ref<string>('')
    const color=ref<typeMsg>('success')

    const notify =(msg:string, typeMsg:typeMsg='success')=>{
        message.value=msg
        color.value=typeMsg
        show.value=true
    }
    return {show, message, color, notify}
})