export const generateInitialData = (
  firstname?: string | undefined,
  lastname?: string | undefined,
  designation?: string | undefined,
  email?: string | undefined,
) => {
  const date = new Date()
  const day = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date)
  const month = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(date)
  const formattedDate = `${date.getDate()}-${month}-${date.getFullYear()}`

  return {
    from: `${email}`,
    to: '',
    cc: '',
    bcc: '',
    subject: `Daily EOD Report |  ${day} ${formattedDate} | Abendsoft`,
    general_worklogs: true,
    spent_hours: false,
    notes: '',
    project_title: false,
    plan_for_tomorrow: '',
    greetings: `Hi,<br/> I hope this message finds you well`,
    signature: `..<br/> <strong style="text-transform: capitalize;">${firstname} ${lastname}</strong>, ${designation} <br/> Abendsoft Pvt Ltd | <a href="https://abendsoft.com" target="_blank">Abendsoft.com</a>`,
  }
}
