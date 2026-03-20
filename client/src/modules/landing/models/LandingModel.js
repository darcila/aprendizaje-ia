import { BaseModel } from '../../../core/BaseModel.js'

export class LandingModel extends BaseModel {
  defaults() {
    return {
      title: 'Construye el Futuro Hoy',
      subtitle: 'La plataforma que impulsa a equipos asombrosos a alcanzar sus metas de manera fácil, rápida y centralizada.',
      features: [
        { id: 1, title: 'Velocidad', desc: 'Rendimiento inigualable en operaciones críticas.' },
        { id: 2, title: 'Seguridad', desc: 'Tu información siempre cifrada y resguardada.' },
        { id: 3, title: 'Escalabilidad', desc: 'Crece sin límites a medida que la demanda lo exija.' }
      ]
    }
  }

  validate() {
    return { valid: true, errors: [] }
  }
}
