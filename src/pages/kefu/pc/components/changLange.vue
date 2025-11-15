<template>

  <div class="main">
      <Form>
        <FormItem label="lang：" online prop="methods" >
          <Select v-model="currentLang">
            <Option value="auto">default</Option>
            <Option value="en">English</Option>

          </Select>
        </FormItem>
      </Form>
    </div>

</template>

<script>
export default {
  data() {
    return {
      currentLang: 'zh-CN',
      icons: {
        'zh-CN': 'logo-python',
        'en-US': 'logo-javascript'
      }
    }
  },
  computed: {
    currentIcon() {
      return this.icons[this.currentLang]
    }
  },
  methods: {
    changeLanguage(lang) {
      this.currentLang = lang
      // 这里添加实际的语言切换逻辑
      this.$i18n.locale = lang
    }
  }
}
</script>
<style lang="stylus" scoped>
  .main {
    display: flex;
    margin-top: 15px;
    height: 365px;
    align-items center;
    justify-content center;
  }
</style>
