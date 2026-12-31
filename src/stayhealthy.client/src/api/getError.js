// Reads the message from an ASP.NET Core ProblemDetails response.
export function getError(data) {
  if (data?.detail) return data.detail;
  if (data?.errors) return Object.values(data.errors).flat().join(' ');
  return 'Could not reach the server. Try again.';
}
