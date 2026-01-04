export const truncateString = (
  input: string,
  maxLength: number = 50
): string => {
  if (input.length > maxLength) {
    return input.slice(0, maxLength) + '...'
  }
  return input
}

export const validateUsername = (username: string) => {
  const regex = /^[\w!@#$%^&*()_+={}\[\]:;"'<>,.?/|\\~`]{2,}$/
  if (regex.test(username)) {
    return { valid: true, message: 'Valid username' }
  } else {
    return {
      valid: false,
      message:
        'Invalid username. It should contain at least 2 alphanumeric characters, underscore or special symbols without spaces or hyphens.',
    }
  }
}

export function startCountdown(
  targetTime: number,
  callback: (time: {
    d1: number
    d2: number
    h1: number
    h2: number
    m1: number
    m2: number
    s1: number
    s2: number
  }) => void
) {
  const interval = setInterval(() => {
    const now = new Date().getTime()
    let timeDifference = targetTime - now

    if (timeDifference <= 0) {
      clearInterval(interval) // Stop countdown when time reaches zero
      callback({ d1: 0, d2: 0, h1: 0, h2: 0, m1: 0, m2: 0, s1: 0, s2: 0 })
      return
    }

    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24))
    timeDifference %= 1000 * 60 * 60 * 24

    const hours = Math.floor(timeDifference / (1000 * 60 * 60))
    timeDifference %= 1000 * 60 * 60

    const minutes = Math.floor(timeDifference / (1000 * 60))
    timeDifference %= 1000 * 60

    const seconds = Math.floor(timeDifference / 1000)

    // Convert numbers to their individual digits
    const [d1, d2] = days.toString().padStart(2, '0').split('').map(Number)
    const [h1, h2] = hours.toString().padStart(2, '0').split('').map(Number)
    const [m1, m2] = minutes.toString().padStart(2, '0').split('').map(Number)
    const [s1, s2] = seconds.toString().padStart(2, '0').split('').map(Number)

    callback({ d1, d2, h1, h2, m1, m2, s1, s2 })
  }, 1000)

  return interval
}

interface Input {
  name: string
  value: string | number | boolean | File | null
}

// export const validateUsername = (username: string) => {
//   const usernameRegex = /^[a-zA-Z0-9._-]+$/;
//   return usernameRegex.test(username);
// };

export function formatMoney(
  amount: number | string,
  currency: string = '$',
  decimalPlaces: number = 2
): string {
  const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount

  if (isNaN(numericAmount)) {
    return 'NaN'
  }

  const formattedAmount = numericAmount.toFixed(decimalPlaces)

  const parts = formattedAmount.split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  return `${currency}${parts.join('.')}`
}

export const appendForm = (inputs: Input[]): FormData => {
  const data = new FormData()

  inputs.forEach((el) => {
    if (el.value !== null && el.value !== undefined) {
      if (el.value instanceof File) {
        // Append file object directly
        data.append(el.name, el.value)
      } else {
        // Convert other types to string and append
        data.append(el.name, String(el.value))
      }
    }
  })

  return data
}

export const formatDate = (dateInput: Date | string | number): string => {
  const date = new Date(dateInput)

  // Months array
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]

  // Get the day, month, and year
  const day = date.getDate()
  const month = months[date.getMonth()]
  const year = date.getFullYear()

  // Determine the day suffix
  const getDaySuffix = (day: number): string => {
    if (day % 10 === 1 && day !== 11) return 'st'
    if (day % 10 === 2 && day !== 12) return 'nd'
    if (day % 10 === 3 && day !== 13) return 'rd'
    return 'th'
  }

  // Format the date
  return `${month} ${day}${getDaySuffix(day)}, ${year}`
}

export const formatDateToDDMMYY = (dateInput: Date | null | number): string => {
  if (dateInput) {
    const date = new Date(dateInput)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = String(date.getFullYear()).slice(-2)
    return `${day}/${month}/${year}`
  } else {
    return `Incorrect Date`
  }
}

export const formatTimeTo12Hour = (dateInput: Date | null | number): string => {
  if (dateInput) {
    const date = new Date(dateInput)
    let hours = date.getHours()
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const ampm = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12 || 12
    return `${hours}:${minutes} ${ampm}`
  } else {
    return `Incorrect Date`
  }
}

type CountdownState = {
  countdown: string // Current countdown string (e.g., "10:23:45:12")
  isExpired: boolean // Whether the current countdown is expired
}

export const calculateRemainingTime = (endTime: Date): CountdownState => {
  const formatTime = (time: number): string => time.toString().padStart(2, '0')
  const now = new Date()
  const timeDifference = endTime.getTime() - now.getTime()

  if (timeDifference <= 0) {
    return { countdown: 'Expired', isExpired: true }
  }

  const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24))
  const hours = Math.floor((timeDifference / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((timeDifference / (1000 * 60)) % 60)
  const seconds = Math.floor((timeDifference / 1000) % 60)

  // Include all units, with leading zeros
  const countdown = `${formatTime(days * 24 + hours)}:${formatTime(
    minutes
  )}:${formatTime(seconds)}`

  return {
    countdown,
    isExpired: false,
  }
}

const countries = [
  { name: 'Afghanistan', flag: 'https://flagcdn.com/w320/af.png' },
  { name: 'Albania', flag: 'https://flagcdn.com/w320/al.png' },
  { name: 'Algeria', flag: 'https://flagcdn.com/w320/dz.png' },
  { name: 'Andorra', flag: 'https://flagcdn.com/w320/ad.png' },
  { name: 'Angola', flag: 'https://flagcdn.com/w320/ao.png' },
  { name: 'Argentina', flag: 'https://flagcdn.com/w320/ar.png' },
  { name: 'Armenia', flag: 'https://flagcdn.com/w320/am.png' },
  { name: 'Australia', flag: 'https://flagcdn.com/w320/au.png' },
  { name: 'Austria', flag: 'https://flagcdn.com/w320/at.png' },
  { name: 'Azerbaijan', flag: 'https://flagcdn.com/w320/az.png' },
  { name: 'Bahamas', flag: 'https://flagcdn.com/w320/bs.png' },
  { name: 'Bahrain', flag: 'https://flagcdn.com/w320/bh.png' },
  { name: 'Bangladesh', flag: 'https://flagcdn.com/w320/bd.png' },
  { name: 'Barbados', flag: 'https://flagcdn.com/w320/bb.png' },
  { name: 'Belarus', flag: 'https://flagcdn.com/w320/by.png' },
  { name: 'Belgium', flag: 'https://flagcdn.com/w320/be.png' },
  { name: 'Belize', flag: 'https://flagcdn.com/w320/bz.png' },
  { name: 'Benin', flag: 'https://flagcdn.com/w320/bj.png' },
  { name: 'Bhutan', flag: 'https://flagcdn.com/w320/bt.png' },
  { name: 'Bolivia', flag: 'https://flagcdn.com/w320/bo.png' },
  { name: 'Bosnia and Herzegovina', flag: 'https://flagcdn.com/w320/ba.png' },
  { name: 'Botswana', flag: 'https://flagcdn.com/w320/bw.png' },
  { name: 'Brazil', flag: 'https://flagcdn.com/w320/br.png' },
  { name: 'Brunei', flag: 'https://flagcdn.com/w320/bn.png' },
  { name: 'Bulgaria', flag: 'https://flagcdn.com/w320/bg.png' },
  { name: 'Burkina Faso', flag: 'https://flagcdn.com/w320/bf.png' },
  { name: 'Burundi', flag: 'https://flagcdn.com/w320/bi.png' },
  { name: 'Cambodia', flag: 'https://flagcdn.com/w320/kh.png' },
  { name: 'Cameroon', flag: 'https://flagcdn.com/w320/cm.png' },
  { name: 'Canada', flag: 'https://flagcdn.com/w320/ca.png' },
  { name: 'Cape Verde', flag: 'https://flagcdn.com/w320/cv.png' },
  { name: 'Central African Republic', flag: 'https://flagcdn.com/w320/cf.png' },
  { name: 'Chad', flag: 'https://flagcdn.com/w320/td.png' },
  { name: 'Chile', flag: 'https://flagcdn.com/w320/cl.png' },
  { name: 'China', flag: 'https://flagcdn.com/w320/cn.png' },
  { name: 'Colombia', flag: 'https://flagcdn.com/w320/co.png' },
  { name: 'Comoros', flag: 'https://flagcdn.com/w320/km.png' },
  { name: 'Congo', flag: 'https://flagcdn.com/w320/cg.png' },
  { name: 'Costa Rica', flag: 'https://flagcdn.com/w320/cr.png' },
  { name: 'Croatia', flag: 'https://flagcdn.com/w320/hr.png' },
  { name: 'Cuba', flag: 'https://flagcdn.com/w320/cu.png' },
  { name: 'Cyprus', flag: 'https://flagcdn.com/w320/cy.png' },
  { name: 'Czech Republic', flag: 'https://flagcdn.com/w320/cz.png' },
  { name: 'Denmark', flag: 'https://flagcdn.com/w320/dk.png' },
  { name: 'Djibouti', flag: 'https://flagcdn.com/w320/dj.png' },
  { name: 'Dominican Republic', flag: 'https://flagcdn.com/w320/do.png' },
  { name: 'Ecuador', flag: 'https://flagcdn.com/w320/ec.png' },
  { name: 'Egypt', flag: 'https://flagcdn.com/w320/eg.png' },
  { name: 'El Salvador', flag: 'https://flagcdn.com/w320/sv.png' },
  { name: 'Estonia', flag: 'https://flagcdn.com/w320/ee.png' },
  { name: 'Ethiopia', flag: 'https://flagcdn.com/w320/et.png' },
  { name: 'Fiji', flag: 'https://flagcdn.com/w320/fj.png' },
  { name: 'Finland', flag: 'https://flagcdn.com/w320/fi.png' },
  { name: 'France', flag: 'https://flagcdn.com/w320/fr.png' },
  { name: 'Gabon', flag: 'https://flagcdn.com/w320/ga.png' },
  { name: 'Gambia', flag: 'https://flagcdn.com/w320/gm.png' },
  { name: 'Georgia', flag: 'https://flagcdn.com/w320/ge.png' },
  { name: 'Germany', flag: 'https://flagcdn.com/w320/de.png' },
  { name: 'Ghana', flag: 'https://flagcdn.com/w320/gh.png' },
  { name: 'Greece', flag: 'https://flagcdn.com/w320/gr.png' },
  { name: 'Guatemala', flag: 'https://flagcdn.com/w320/gt.png' },
  { name: 'Honduras', flag: 'https://flagcdn.com/w320/hn.png' },
  { name: 'Hungary', flag: 'https://flagcdn.com/w320/hu.png' },
  { name: 'Iceland', flag: 'https://flagcdn.com/w320/is.png' },
  { name: 'India', flag: 'https://flagcdn.com/w320/in.png' },
  { name: 'Indonesia', flag: 'https://flagcdn.com/w320/id.png' },
  { name: 'Iran', flag: 'https://flagcdn.com/w320/ir.png' },
  { name: 'Iraq', flag: 'https://flagcdn.com/w320/iq.png' },
  { name: 'Ireland', flag: 'https://flagcdn.com/w320/ie.png' },
  { name: 'Italy', flag: 'https://flagcdn.com/w320/it.png' },
  { name: 'Japan', flag: 'https://flagcdn.com/w320/jp.png' },
  { name: 'Kenya', flag: 'https://flagcdn.com/w320/ke.png' },
  { name: 'Malaysia', flag: 'https://flagcdn.com/w320/my.png' },
  { name: 'Mexico', flag: 'https://flagcdn.com/w320/mx.png' },
  { name: 'Netherlands', flag: 'https://flagcdn.com/w320/nl.png' },
  { name: 'Nigeria', flag: 'https://flagcdn.com/w320/ng.png' },
  { name: 'Pakistan', flag: 'https://flagcdn.com/w320/pk.png' },
  { name: 'Russia', flag: 'https://flagcdn.com/w320/ru.png' },
  { name: 'South Africa', flag: 'https://flagcdn.com/w320/za.png' },
  { name: 'Spain', flag: 'https://flagcdn.com/w320/es.png' },
  { name: 'United Kingdom', flag: 'https://flagcdn.com/w320/gb.png' },
  { name: 'United States', flag: 'https://flagcdn.com/w320/us.png' },
]

export default countries
