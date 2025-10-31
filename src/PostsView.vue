<script setup>
import { ref, onMounted } from 'vue'
import { db } from './firebase'
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore"

const motorcycles = ref([])
const newMotorcycle = ref('')
const editingId = ref(null)

// READ
const loadMotorcycles = async () => {
  const querySnapshot = await getDocs(collection(db, "motorcycles"))
  motorcycles.value = querySnapshot.docs.map(doc => ({ id: doc.id, model: doc.data().model }))
}

// CREATE
const addMotorcycle = async () => {
  if (!newMotorcycle.value.trim()) return
  const docRef = await addDoc(collection(db, "motorcycles"), { model: newMotorcycle.value })
  motorcycles.value.unshift({ id: docRef.id, model: newMotorcycle.value })
  newMotorcycle.value = ''
}

// UPDATE
const saveEdit = async (bike) => {
  const bikeRef = doc(db, "motorcycles", bike.id)
  await updateDoc(bikeRef, { model: bike.model })
  editingId.value = null
}

// DELETE
const deleteMotorcycle = async (id) => {
  const bikeRef = doc(db, "motorcycles", id)
  await deleteDoc(bikeRef)
  motorcycles.value = motorcycles.value.filter(b => b.id !== id)
}

// Load on mounted
onMounted(loadMotorcycles)


</script>

<template>
  <h1>Motorcykel Booking</h1>



  <form @submit.prevent="addMotorcycle">
    <input v-model="newMotorcycle" placeholder="Skriv modelnavn..." />
    <button>Book Motorcykel</button>
  </form>


  <ul>
    <li v-for="bike in motorcycles" :key="bike.id">
      <span v-if="editingId !== bike.id">{{ bike.model }}</span>
      <input v-else v-model="bike.model" />

      <button v-if="editingId !== bike.id" @click="editingId = bike.id">
        Ændre Valg
      </button>
      <button v-else @click="saveEdit(bike)">
        Gem Booking
      </button>

      <button @click="deleteMotorcycle(bike.id)">Slet</button>
    </li>
  </ul>
</template>
