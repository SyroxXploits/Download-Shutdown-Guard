import { exec } from 'child_process'
import { ShutdownAction } from '../shared/types'
import { logger } from './logger'

// Execute a Windows shutdown command
export function executeShutdown(action: ShutdownAction): Promise<void> {
  return new Promise((resolve, reject) => {
    let cmd: string

    switch (action) {
      case 'shutdown':
        cmd = 'shutdown /s /t 0'
        break
      case 'restart':
        cmd = 'shutdown /r /t 0'
        break
      case 'signout':
        // /l = log off the current user
        cmd = 'shutdown /l'
        break
      case 'sleep':
        // rundll32 powrprof.dll,SetSuspendState 0,1,0 => sleep
        cmd = 'rundll32.exe powrprof.dll,SetSuspendState 0,1,0'
        break
      case 'hibernate':
        cmd = 'shutdown /h'
        break
      default:
        cmd = 'shutdown /s /t 0'
    }

    logger.info(`Executing shutdown action: ${action} — command: ${cmd}`)

    exec(cmd, (error) => {
      if (error) {
        logger.error('Shutdown command failed:', error)
        reject(error)
      } else {
        resolve()
      }
    })
  })
}
