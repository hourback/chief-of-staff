import 'package:eve/core/theme/app_colors.dart';
import 'package:flutter/material.dart';

class NotesCard extends StatelessWidget {
  const NotesCard({
    required this.initialNotes,
    required this.onChanged,
    super.key,
  });

  final String initialNotes;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(22),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 44,
                  height: 44,
                  decoration: BoxDecoration(
                    color: AppColors.lavender.withOpacity(0.8),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: const Icon(
                    Icons.edit_note_rounded,
                    color: AppColors.sageDark,
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Text('Gentle notes', style: textTheme.titleLarge),
                ),
              ],
            ),
            const SizedBox(height: 14),
            TextFormField(
              initialValue: initialNotes,
              onChanged: onChanged,
              minLines: 4,
              maxLines: 8,
              textInputAction: TextInputAction.newline,
              decoration: const InputDecoration(
                hintText:
                    'What feels heavy? What is one kind next step Eve can help you remember?',
              ),
            ),
          ],
        ),
      ),
    );
  }
}
