import { newFakeUser } from '../common/fakeuser.js'
import { Proxies } from '../../support/proxies.js'
import { Syncit } from '../../support/syncit.js'
import { Auth } from '../../support/auth.js'
class FakeSession {
  constructor() {
    this._usersByPlatform = new Map()
    this._getUsersForPlatform()
  }
  _getUsersForPlatform() {
    const platform = Auth.getPlatform() || 'google'
    if (!this._usersByPlatform.has(platform)) {
      const tokenInfo = Syncit.fxGetAccessTokenInfo().tokenInfo
      this._usersByPlatform.set(platform, {
        // Active user is the impersonated user (the one we're acting as)
        activeUser: newFakeUser(tokenInfo),
        // Effective user is also the impersonated user in this context
        effectiveUser: newFakeUser(tokenInfo)
      })
    }
    return this._usersByPlatform.get(platform)
  }
  __reset() {
    this._usersByPlatform.clear()
  }
  getActiveUser() {
    return this._getUsersForPlatform().activeUser
  }
  get __activeUser() {
    return this.getActiveUser()
  }
  /**
   * there's no difference between active/effective on node
   * @returns {FakeUser}
   */
  getEffectiveUser() {
    return this._getUsersForPlatform().effectiveUser
  }
  /**
   * @returns {string}
   */
  getActiveUserLocale() {
    const lang =
      process.env.LANG ||
      process.env.LANGUAGE ||
      process.env.LC_ALL ||
      process.env.LC_MESSAGES ||
      (function () {
        try {
          return Intl.DateTimeFormat().resolvedOptions().locale
        } catch (e) {
          return 'en'
        }
      })() ||
      'en'
    // it'll be a format like en_US.UTF-8 so we need to drop the encoding to be like apps script
    return lang.split(/[._-]/)[0]
  }
  /**
   * this'll come from the manifest on Node (on Apps Script it'll be where the user is running from)
   * it's the same as the timezone
   * @returns {string}
   */
  getScriptTimeZone() {
    return Auth.getTimeZone()
  }
  /**
   * this'll be an encrypted user ID - same as the one used for property/cache stores identification
   * it's the same as the timezone
   * @returns {string}
   */
  getTemporaryActiveUserKey() {
    return Auth.getHashedUserId()
  }
}

export const newFakeSession = (...args) => Proxies.guard(new FakeSession(...args))