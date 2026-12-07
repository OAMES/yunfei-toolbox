# Updating Data Illustrator

Edit data.json on GitHub and commit it through the repository's normal workflow.
GitHub Pages will update the dashboard after deployment. Only publish data
you intend to make public.

- label names the data shown above the dashboard. Replace "Synthetic example data"
  when replacing the examples with approved public figures.
- groups holds one object per row. Use a short display name in name.
- robotHours and humanHours are nonnegative numbers in hours. Decimals are
  supported. Use 0 for a measured zero. Remove a row if its figures are unknown.
- Use an empty groups array to show an empty dashboard.
