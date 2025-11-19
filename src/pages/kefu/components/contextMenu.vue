<!-- ContextMenu.vue -->
<template>
  <ul
      v-show="visible"
      :style="{ left: left + 'px', top: top + 'px' }"
      class="context-menu"
      @click.stop
  >
    <li @click="deleteMsg(items)">
      删除
    </li>
  </ul>
</template>

<script>
import {
  softdeleteRecord
} from '@/api/kefu'
export default {
  name: 'ContextMenu',
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      visible: false,
      left: 0,
      top: 0
    }
  },
  methods: {
    show(e) {
      this.visible = true
      this.left = e.pageX
      this.top = e.pageY
      document.addEventListener('click', this.hide)
    },
    hide() {
      this.visible = false
      document.removeEventListener('click', this.hide)
    },
    handleClick(item) {
      if (item.action) {
        item.action()
      }
      this.hide()
    },
    deleteMsg(item) {
      console.log(item)
      softdeleteRecord({
        id: item.id
      }).then(res => {
        console.log(res)
      })
      console.log('删除操作')
    }

  }
}
</script>

<style scoped>
.context-menu {
  position: fixed;
  margin: 0;
  padding: 5px 0;
  background: white;
  border-radius: 4px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  list-style: none;
}

.context-menu li {
  padding: 8px 20px;
  cursor: pointer;
}

.context-menu li:hover {
  background: #f0f0f0;
}
</style>
