// Remplace la bibliothèque de journaux de Microsoft, pour n'avoir rien d'autre à installer
namespace Microsoft.Extensions.Logging;
public interface ILogger { } public interface ILogger<out T> : ILogger { }
public static class Muet {
  public static void LogDebug(this ILogger l, string m, params object[] a) { } public static void LogInformation(this ILogger l, string m, params object[] a) { } public static void LogWarning(this ILogger l, string m, params object[] a) { } public static void LogError(this ILogger l, string m, params object[] a) { } public static void LogTrace(this ILogger l, string m, params object[] a) { } public static void LogCritical(this ILogger l, string m, params object[] a) { }
  public static void LogError(this ILogger l, Exception e, string m, params object[] a) { } public static void LogWarning(this ILogger l, Exception e, string m, params object[] a) { } public static void LogDebug(this ILogger l, Exception e, string m, params object[] a) { } }
