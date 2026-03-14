const { defineStore } = Pinia

export const useCharacterStore = defineStore("characters", {

  state: () => ({
    characters: [],
    search: "",
    filterStatus: "all",
    order: "asc",
    favorites: JSON.parse(localStorage.getItem("favorites")) || []
  }),

  actions: {

    async loadCharacters() {

      const res = await fetch("https://rickandmortyapi.com/api/character")
      const data = await res.json()

      this.characters = data.results

    },

    toggleFavorite(character){

      const index = this.favorites.findIndex(c => c.id === character.id)

      if(index === -1){
        this.favorites.push(character)
      }else{
        this.favorites.splice(index,1)
      }

      localStorage.setItem("favorites", JSON.stringify(this.favorites))

    }

  },

  getters: {

    filteredCharacters(state){

      let list = [...state.characters]

      if(state.search){
        list = list.filter(c =>
          c.name.toLowerCase().includes(state.search.toLowerCase())
        )
      }

      if(state.filterStatus !== "all"){
        list = list.filter(c => c.status === state.filterStatus)
      }

      if(state.order === "asc"){
        list.sort((a,b)=>a.name.localeCompare(b.name))
      }else{
        list.sort((a,b)=>b.name.localeCompare(a.name))
      }

      return list
    }

  }

})