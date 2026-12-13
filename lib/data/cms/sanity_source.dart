import 'package:http/http.dart' as http;

import '../../models/fair_event.dart';
import '../event_source.dart';

/// Sanity's hosted Content Lake, queried through the GROQ HTTP API.
class SanityEventSource implements EventSource {
  SanityEventSource(
    this.client, {
    required this.projectId,
    this.dataset = 'production',
    this.token = '',
  });

  final http.Client client;
  final String projectId;
  final String dataset;

  /// Only use a read-only token for a private dataset. App-bundled tokens are
  /// visible to users, so never pass a write-capable token here.
  final String token;

  static const query =
      '*[_type == "fairEvent"] | order(startsAt asc) '
      '{_id, title, orgId, startsAt, venue, description, cancelled}';

  @override
  String get name => 'Sanity';

  @override
  Future<List<FairEvent>> fetchEvents() async {
    final uri = Uri.https(
      '$projectId.apicdn.sanity.io',
      '/v2025-02-19/data/query/$dataset',
      {'query': query},
    );
    final headers = <String, String>{
      if (token.isNotEmpty) 'Authorization': 'Bearer $token',
    };
    final json = await getJson(client, uri, cms: name, headers: headers);
    final result = (json as Map<String, dynamic>)['result'] as List<dynamic>;

    return [
      for (final item in result.cast<Map<String, dynamic>>())
        FairEvent(
          id: item['_id'] as String,
          title: item['title'] as String? ?? '',
          orgId: item['orgId'] as String? ?? '',
          startsAt: DateTime.parse(item['startsAt'] as String),
          venue: item['venue'] as String? ?? '',
          description: item['description'] as String? ?? '',
          cancelled: item['cancelled'] as bool? ?? false,
        ),
    ];
  }
}
