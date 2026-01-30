// Simple smoke test for AZUREA HUB server
// Usage: node tests/smokeTest.js

const fs = require('fs')

const API = 'http://localhost:4000/api'

async function run(){
  try{
    console.log('1) Login')
    const loginRes = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@azurea.test', password: 'ChangeMe123!' })
    })
    const login = await loginRes.json()
    console.log('Login response:', login)
    if (!login.token) throw new Error('Login failed')

    const token = login.token

    console.log('\n2) Create menu item')
    const createMenuRes = await fetch(`${API}/menu`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ name: 'Test Cocktail', category: 'cocktail', price: 14.5 })
    })
    const createdMenu = await createMenuRes.json()
    console.log('Created menu item:', createdMenu)

    console.log('\n3) List menu items')
    const listMenuRes = await fetch(`${API}/menu`)
    const listMenu = await listMenuRes.json()
    console.log('Menu items count:', Array.isArray(listMenu) ? listMenu.length : 'error',)

    console.log('\n4) Create event (no image)')
    const createEventRes = await fetch(`${API}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ title: 'SmokeTest DJ Night', description: 'Test event', date: new Date().toISOString() })
    })
    const createdEvent = await createEventRes.json()
    console.log('Created event:', createdEvent)

    console.log('\n5) List events')
    const listEventsRes = await fetch(`${API}/events`)
    const listEvents = await listEventsRes.json()
    console.log('Events count:', Array.isArray(listEvents) ? listEvents.length : 'error')

    console.log('\n6) Get contact info')
    const contactRes = await fetch(`${API}/contact`)
    const contact = await contactRes.json()
    console.log('Contact before update:', contact)

    console.log('\n7) Update contact info')
    const updateContactRes = await fetch(`${API}/contact`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ address: '123 New Night Ave', phone: '+1 (555) 000-0000', openingHours: 'Thu-Sun 9pm-3am' })
    })
    const updatedContact = await updateContactRes.json()
    console.log('Contact after update:', updatedContact)

    console.log('\nSmoke test finished successfully')
  }catch(err){
    console.error('Smoke test failed:', err)
  }
}

run()
