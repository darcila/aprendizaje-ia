import { BaseViewModel } from '../../../core/BaseViewModel.js'
import { eventBus } from '../../../shared/utils/eventBus.js'

export class LandingViewModel extends BaseViewModel {
  _initState() {
    super._initState()
    // Inicializar estado usando el modelo
    this.setState({
      title: this._model.get('title'),
      subtitle: this._model.get('subtitle'),
      features: this._model.get('features'),
      isAnimated: false
    })
  }

  async onMount() {
    // Al montar la vista, disparamos una ligera demora para las animaciones CSS dependientes del estado
    setTimeout(() => {
      this.setState({ isAnimated: true })
    }, 100)
  }

  /**
   * Comando expuesto a la View para navegar al inicio de sesión.
   */
  goToLogin() {
    eventBus.emit('landing:goToLogin', {})
  }
}
