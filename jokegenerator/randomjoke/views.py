from django.shortcuts import render
import requests

def random_joke(request):
    try:
        url='https://v2.jokeapi.dev/joke/Any'
        # Note: verify=False is used due to SSL certificate issues
        # In production, proper SSL certificates should be configured
        response = requests.get(url, timeout=10, verify=False)
        response.raise_for_status()  # Raise an exception for bad status codes
        joke = response.json()

        if joke['type'] == 'twopart':
            setup = joke['setup']
            punchline = joke['delivery']
        else:
            setup = joke['joke']
            punchline = ''

        return render(request, 'joke.html', {'setup': setup, 'punchline': punchline})
    except requests.exceptions.RequestException as e:
        # Handle API errors gracefully
        return render(request, 'joke.html', {
            'setup': 'Sorry, couldn\'t fetch a joke right now.',
            'punchline': f'Error: {str(e)}'
        })
    except Exception as e:
        # Handle any other errors
        return render(request, 'joke.html', {
            'setup': 'An unexpected error occurred.',
            'punchline': f'Error: {str(e)}'
        })