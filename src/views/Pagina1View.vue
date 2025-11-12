<template>
  <div class="Home pa-4">
    <!-- BOTÓN PRINCIPAL PARA AGREGAR NUEVO PRODUCTO -->
    <v-btn color="primary" class="mb-4" @click="abrirFormulario()">
      <v-icon left>mdi-plus</v-icon> Nuevo artículo
    </v-btn>

    <!-- LISTADO DE PRODUCTOS -->
    <v-list flat>
      <v-subheader>Artículos</v-subheader>

      <div v-for="tarea in tareas" :key="tarea.id">
        <v-list-item>
          <v-card class="mx-auto mb-4" max-width="344" outlined>
            <v-list-item three-line>
              <v-list-item-content>
                <div class="text-overline mb-4">{{ tarea.categoria }}</div>
                <v-list-item-title class="text-h5 mb-1">{{ tarea.titulo }}</v-list-item-title>
                <v-list-item-subtitle>{{ tarea.descripcion }}</v-list-item-subtitle>
              </v-list-item-content>
              <v-list-item-avatar tile size="80" color="grey">
                <v-img :src="tarea.imagen || 'https://cdn.vuetifyjs.com/images/cards/sunshine.jpg'" contain></v-img>
              </v-list-item-avatar>
            </v-list-item>
            <v-card-actions>
              <v-btn icon color="blue" @click.stop="editarTarea(tarea)">
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
              <v-btn icon color="red" @click.stop="borrarTarea(tarea.id)">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-list-item>
      </div>
    </v-list>

    <!-- FORMULARIO MODAL -->
    <v-dialog v-model="dialog" max-width="500">
      <v-card>
        <v-card-title>{{ modoEdicion ? 'Editar artículo' : 'Nuevo artículo' }}</v-card-title>

        <v-card-text>
          <v-text-field v-model="form.titulo" label="Título" required />
          <v-text-field v-model="form.categoria" label="Categoría" />
          <v-textarea v-model="form.descripcion" label="Descripción" />
          <v-text-field v-model="form.imagen" label="URL Imagen" />
        </v-card-text>

        <v-card-actions>
          <v-btn text @click="cerrarDialogo">Cancelar</v-btn>
          <v-btn color="primary" text @click="guardarTarea">
            {{ modoEdicion ? 'Guardar cambios' : 'Agregar' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/firebase/config";

export default {
  name: "Home",

  setup() {
    // 🔹 Variables reactivas
    const tareas = ref([]);
    const dialog = ref(false);
    const modoEdicion = ref(false);
    const idEditando = ref(null);
    const form = ref({ titulo: "", categoria: "", descripcion: "", imagen: "" });

    // 🔹 Función para obtener productos de Firestore
    const obtenerProductos = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "productos"));
        tareas.value = querySnapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
      } catch (error) {
        console.error("Error al obtener productos:", error);
      }
    };

    // 🔹 Guardar nuevo o editar existente
    const guardarTarea = async () => {
      if (!form.value.titulo.trim()) {
        alert("El título es obligatorio");
        return;
      }

      try {
        if (modoEdicion.value) {
          const refDoc = doc(db, "productos", idEditando.value);
          await updateDoc(refDoc, { ...form.value });
        } else {
          await addDoc(collection(db, "productos"), { ...form.value });
        }
        cerrarDialogo();
        obtenerProductos();
      } catch (error) {
        console.error("Error al guardar:", error);
      }
    };

    // 🔹 Eliminar producto
    const borrarTarea = async (id) => {
      if (confirm("¿Deseas eliminar este producto?")) {
        try {
          await deleteDoc(doc(db, "productos", id));
          obtenerProductos();
        } catch (error) {
          console.error("Error al eliminar:", error);
        }
      }
    };

    // 🔹 Editar producto
    const editarTarea = (tarea) => {
      modoEdicion.value = true;
      idEditando.value = tarea.id;
      form.value = { ...tarea };
      dialog.value = true;
    };

    // 🔹 Abrir formulario vacío
    const abrirFormulario = () => {
      modoEdicion.value = false;
      form.value = { titulo: "", categoria: "", descripcion: "", imagen: "" };
      dialog.value = true;
    };

    const cerrarDialogo = () => {
      dialog.value = false;
    };

    // 🔹 Cargar productos al montar el componente
    onMounted(() => {
      obtenerProductos();
    });

    return {
      tareas,
      dialog,
      modoEdicion,
      idEditando,
      form,
      obtenerProductos,
      guardarTarea,
      borrarTarea,
      editarTarea,
      abrirFormulario,
      cerrarDialogo,
    };
  },
};
</script>
