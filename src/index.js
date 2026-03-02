import MyButton from './components/MyButton.vue';
import './styles/variables.css';

// 插件模式 (用於 app.use)
export default {
  install: (app) => {
    app.component('MyButton', MyButton);
  }
};

// 命名導出 (用於 import { MyButton })
export { MyButton };
