import { useCharacterStore } from "./store.js"

const { createApp } = Vue
const { createPinia } = Pinia
// crear app
const app = createApp({

  data(){
    return{
      store: null
    }
  },

  mounted(){
    this.store = useCharacterStore()
    this.store.loadCharacters()
  }

})
// componente
app.component("character-card", {

  props:["character"],

  setup(){

    const store = useCharacterStore()

    return { store }

  },

  template:`
    <div class="card">
      <img :src="character.image" :alt="character.name" />
      <h3>{{ character.name }}</h3>
      <p>Especie: {{ character.species }}</p>
      <p>Estado: {{ character.status }}</p>

      <button @click="mostrarInfo">
        Ver información completa
      </button>

      <button @click="store.toggleFavorite(character)">
        ⭐ Favorito
      </button>
    </div>
  `,

  methods:{
    mostrarInfo(){
      alert(JSON.stringify(this.character, null, 2))
    },

    agregarFavorito(){

      let favoritos = JSON.parse(localStorage.getItem("favoritos")) || []

      const existe = favoritos.find(c => c.id === this.character.id)

      if(!existe){
        favoritos.push(this.character)
        localStorage.setItem("favoritos", JSON.stringify(favoritos))
        alert("Personaje agregado a favoritos")
      }else{
        alert("Este personaje ya está en favoritos")
      }

    }
  }

})

const pinia = createPinia()

app.use(pinia)

app.mount("#app")