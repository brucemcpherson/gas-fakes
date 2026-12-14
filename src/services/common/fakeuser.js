import { Proxies } from '../../support/proxies.js'
import { lsnUnimplementable } from '../../support/lsn/lsnhelpers.js'

/**
 * returned by Session.getActiveUser,getEffectiveUser()
 * the only method documented nowadays is getEmail()
 * @class FakeUser
 */
class FakeUser {
  /**
   * @param {object} p tokeninfo
   * @param {string} p.email email
   * @returns {FakeUser}
   */
  constructor ({email,name,photoUrl,domain,platform}) {
    this.__email = email
    this.__domain = domain
    this.__photoUrl = photoUrl
    this.__name = name
    this.__platform = platform || (typeof ScriptApp !== "undefined" ? ScriptApp.__platform : "google") || "google"
  }
  getEmail () {
    return this.__email
  }
  toString () {
    return this.getEmail()
  }
  getDomain() {
    if (this.__platform === "lsn") {
      return lsnUnimplementable("User.getDomain")
    }
    return this.__domain
  }
  getPhotoUrl() {
    if (this.__platform === "lsn") {
      return lsnUnimplementable("User.getPhotoUrl")
    }
    return this.__photoUrl
  }
  getName() {
    return this.__name
  }
}

/**
 * create a new FakeUser instance
 * @param  {...any} args 
 * @returns {FakeUser}
 */
export const newFakeUser = (...args) => {
  return Proxies.guard(new FakeUser(...args))
}