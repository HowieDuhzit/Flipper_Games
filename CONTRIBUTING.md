# Contributing to Flipper Zero Development Boilerplate

Thank you for your interest in contributing to this Flipper Zero development boilerplate! This document provides guidelines and information for contributors.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Documentation](#documentation)
- [Testing](#testing)
- [Issues](#issues)

## Code of Conduct

This project follows a code of conduct that we expect all contributors to adhere to. By participating, you are expected to uphold this code.

### Our Pledge

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch for your feature or bugfix
4. Make your changes
5. Test your changes
6. Submit a pull request

## How to Contribute

### Types of Contributions

- **Bug Reports**: Report bugs and issues
- **Feature Requests**: Suggest new features or improvements
- **Documentation**: Improve or add documentation
- **Code**: Fix bugs or implement new features
- **Examples**: Add new example applications
- **Tutorials**: Create or improve tutorials

### Reporting Issues

When reporting issues, please include:

- Clear description of the problem
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details (OS, Flipper firmware version, etc.)
- Screenshots or logs if applicable

### Suggesting Features

When suggesting features, please include:

- Clear description of the feature
- Use case and motivation
- Proposed implementation (if you have ideas)
- Any alternatives considered

## Development Setup

### Prerequisites

- Flipper Zero device
- Python 3.6+
- Node.js 16+
- Git
- Text editor or IDE

### Setup Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/flipper-games.git
   cd flipper-games
   ```

2. Install dependencies:
   ```bash
   npm install
   pip install fbt ufbt
   ```

3. Set up development environment:
   ```bash
   npm run setup
   ```

## Pull Request Process

### Before Submitting

1. Ensure your code follows the coding standards
2. Add tests for new functionality
3. Update documentation as needed
4. Test your changes thoroughly
5. Ensure all tests pass

### Pull Request Template

When creating a pull request, please include:

- **Description**: What changes were made and why
- **Type**: Bug fix, feature, documentation, etc.
- **Testing**: How the changes were tested
- **Breaking Changes**: Any breaking changes
- **Checklist**: Completed items from the PR checklist

### Review Process

1. All PRs require review before merging
2. Address feedback promptly
3. Keep PRs focused and atomic
4. Update documentation as needed
5. Ensure CI/CD checks pass

## Coding Standards

### General Guidelines

- Write clean, readable code
- Use meaningful variable and function names
- Add comments for complex logic
- Follow existing code style
- Keep functions small and focused

### C Code Standards

- Use 4 spaces for indentation
- Use snake_case for variables and functions
- Use UPPER_CASE for constants
- Add function documentation comments
- Handle errors appropriately

```c
// Example C code style
int my_function(int parameter) {
    if (parameter < 0) {
        return -1;  // Error case
    }
    
    // Main logic here
    int result = parameter * 2;
    return result;
}
```

### JavaScript Code Standards

- Use 2 spaces for indentation
- Use camelCase for variables and functions
- Use UPPER_CASE for constants
- Add JSDoc comments for functions
- Use const/let instead of var

```javascript
// Example JavaScript code style
/**
 * My function description
 * @param {number} parameter - The parameter description
 * @returns {number} The result
 */
function myFunction(parameter) {
    if (parameter < 0) {
        return -1;  // Error case
    }
    
    // Main logic here
    const result = parameter * 2;
    return result;
}
```

### Documentation Standards

- Use Markdown for documentation
- Include code examples
- Keep documentation up to date
- Use clear, concise language
- Include screenshots when helpful

## Documentation

### Types of Documentation

- **API Documentation**: Function and class references
- **Tutorials**: Step-by-step guides
- **Examples**: Code examples and applications
- **README**: Project overview and setup
- **Changelog**: Version history

### Writing Documentation

- Use clear, simple language
- Include code examples
- Test all code examples
- Keep documentation current
- Use consistent formatting

## Testing

### Testing Guidelines

- Write tests for new functionality
- Test edge cases and error conditions
- Ensure tests are deterministic
- Keep tests simple and focused
- Update tests when changing functionality

### Test Types

- **Unit Tests**: Test individual functions
- **Integration Tests**: Test component interactions
- **End-to-End Tests**: Test complete workflows
- **Manual Tests**: Test on actual hardware

### Running Tests

```bash
# Run all tests
npm test

# Run specific test
npm test -- --grep "test name"

# Run tests in watch mode
npm run test:watch
```

## Issues

### Issue Labels

- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Improvements to documentation
- `question`: Further information is requested
- `good first issue`: Good for newcomers
- `help wanted`: Extra attention is needed

### Issue Lifecycle

1. **New**: Issue is created
2. **Triage**: Issue is reviewed and labeled
3. **In Progress**: Someone is working on it
4. **Review**: Solution is being reviewed
5. **Closed**: Issue is resolved

## Release Process

### Versioning

We use [Semantic Versioning](https://semver.org/):
- **MAJOR**: Incompatible API changes
- **MINOR**: New functionality in a backwards compatible manner
- **PATCH**: Backwards compatible bug fixes

### Release Checklist

- [ ] Update version numbers
- [ ] Update CHANGELOG.md
- [ ] Run all tests
- [ ] Update documentation
- [ ] Create release notes
- [ ] Tag the release
- [ ] Publish to package managers

## Community

### Getting Help

- Check the documentation first
- Search existing issues
- Ask questions in discussions
- Join the community Discord

### Contributing Guidelines

- Be patient with newcomers
- Provide constructive feedback
- Help others learn and grow
- Share knowledge and experience

## License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

## Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/flipper-games/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/flipper-games/discussions)
- **Discord**: [Community Discord](https://discord.gg/your-discord)

Thank you for contributing to the Flipper Zero development community!
