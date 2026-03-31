<script setup>
import MailIcon from '@/icons/email.svg?component'
import PhoneIcon from '@/icons/phone.svg?component'

const contacts = [
  {
    id: 1,
    icon: MailIcon,
    name: 'Электронная почта',
    data: 'logistics@oceanova.com',
    type: 'email'
  },
  // {
  //   id: 2,
  //   icon: PhoneIcon,
  //   name: 'Контактный телефон',
  //   data: '+79681111111',
  //   type: 'phone'
  // }
]

const getLink = (contact) => {
  if(contact.type === 'email') {
    return `mailto:${contact.data}`
  } else {
    return `telto:${contact.data}`
  }
}
</script>

<template>
  <div class="contacts">
    <div class="center-wrap">
      <h2 class="contacts__title">Наши контакты</h2>
      <div class="contacts__info">
        <div 
          class="contacts__info-item" 
          v-for="contact in contacts" 
          :key="contact.id"
        >
          <component 
            :is="contact.icon" 
            class="contacts__icon"
          />          
            <span class="contacts__info-name">{{ contact.name }}: </span>
            <a :href="getLink(contact)">
              <span class="contacts__info-data">{{ contact.data }}</span>
            </a>
        </div>
      </div>
    </div>
  </div>
</template>
<style src="./__contacts.css" lang="css"></style>