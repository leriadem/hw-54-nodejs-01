// 1
function isDebugMode() {
  const env = process.env.NODE_ENV

  const isDebug = env === 'development'

  console.log(`NODE_ENV: ${env}`);
  console.log(`Is debug mode: ${isDebug}`)

  return isDebug;
}

// 2
// Функції для кодування даних з довільною кількістю аргументів
function encodeToBase64(...args) {
  try {
    console.log('Encoding to Base64. Args:', args)

    const combined = args.join(':')
    const encoded = Buffer.from(combined, 'utf8').toString('base64')

    console.log('Encoded Base64:', encoded)
    return encoded
  } catch (error) {
    console.error('Error encoding to Base64:', error)
    throw error
  }
}

function encodeToHex(...args) {
  try {
    console.log('Encoding to Hex. Args:', args)

    const combined = args.join(':')
    const encoded = Buffer.from(combined, 'utf8').toString('hex')

    console.log('Encoded Hex:', encoded)
    return encoded
  } catch (error) {
    console.error('Error encoding to Hex:', error)
    throw error
  }
}

// Функції для декодування даних
function decodeFromBase64(base64String) {
  try {
    console.log('Decoding from Base64:', base64String)

    const decoded = Buffer.from(base64String, 'base64').toString('utf8')

    console.log('Decoded string:', decoded)
    return decoded
  } catch (error) {
    console.error('Error decoding from Base64:', error)
    throw error
  }
}

function decodeFromHex(hexString) {
   try {
    console.log('Decoding from Hex:', hexString)

    const decoded = Buffer.from(hexString, 'hex').toString('utf8')

    console.log('Decoded string:', decoded)
    return decoded
  } catch (error) {
    console.error('Error decoding from Hex:', error)
    throw error
  }
}

// ! Приклад використання:
// const base64Encoded = encodeToBase64('john@email.com', '123', 'extraData')
// console.log('Base64 Encoded:', base64Encoded)
//
// const hexEncoded = encodeToHex('john@email.com', '123', 'extraData')
// console.log('Hex Encoded:', hexEncoded)
//
// const base64Decoded = decodeFromBase64(base64Encoded)
// console.log('Base64 Decoded:', base64Decoded)
//
// const hexDecoded = decodeFromHex(hexEncoded)
// console.log('Hex Decoded:', hexDecoded)

// 3

function safeDecodeFromBase64(base64String) {
  try {
    const base64Regex = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/

    if (!base64Regex.test(base64String)) {
      console.error('Invalid base64 string')
      throw new Error('Invalid base64 string')
    }

    const decoded = Buffer.from(base64String, 'base64').toString('utf8')

    console.log('Decoded Base64:', decoded)
    return decoded
  } catch (error) {
    console.error('Error decoding from Base64:', error.message)
    throw error
  }
}

function safeDecodeFromHex(hexString) {
  try {
    const hexRegex = /^[0-9a-fA-F]+$/

    if (!hexRegex.test(hexString) || hexString.length % 2 !== 0) {
      console.error('Invalid hex string')
      throw new Error('Invalid hex string')
    }

    const decoded = Buffer.from(hexString, 'hex').toString('utf8')

    console.log('Decoded Hex:', decoded)
    return decoded
  } catch (error) {
    console.error('Error decoding from Hex:', error.message)
    throw error
  }
}

// ! Приклад використання:
// const safeBase64Decoded = safeDecodeFromBase64(base64Encoded)
// console.log('Safe Base64 Decoded:', safeBase64Decoded)
//
// const safeHexDecoded = safeDecodeFromHex(hexEncoded)
// console.log('Safe Hex Decoded:', safeHexDecoded)

export {
  isDebugMode,
  encodeToBase64,
  encodeToHex,
  decodeFromBase64,
  decodeFromHex,
  safeDecodeFromBase64,
  safeDecodeFromHex
}
