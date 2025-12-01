export const validateSqlInjection = (input: string): boolean => {
    const sqlInjectionPattern = /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|CREATE|EXEC|EXECUTE|DECLARE|TRUNCATE)\b)|(--|;|\/\*|\*\/|@@|@|\bOR\b|\bAND\b)/i;
    return sqlInjectionPattern.test(input);
}